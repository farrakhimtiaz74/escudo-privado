import struct, sys

UNIT = {1:1, 2:1, 3:2, 4:4, 5:4, 6:1, 7:1, 8:2, 9:4, 10:4}   # swap width per element
TSIZE = {1:1, 2:1, 3:2, 4:4, 5:8, 6:1, 7:1, 8:2, 9:4, 10:8}
POINTERS = {0x8769, 0x8825}

def read_ifd(d, base, bo, off):
    u16 = lambda o: struct.unpack_from(bo + 'H', d, base + o)[0]
    u32 = lambda o: struct.unpack_from(bo + 'I', d, base + o)[0]
    ents = []
    n = u16(off)
    for i in range(n):
        e = off + 2 + 12 * i
        tag, typ, cnt = u16(e), u16(e + 2), u32(e + 4)
        size = TSIZE[typ] * cnt
        raw = d[base + e + 8: base + e + 12] if size <= 4 else d[base + u32(e + 8): base + u32(e + 8) + size]
        if tag in POINTERS:
            child = read_ifd(d, base, bo, u32(e + 8))
            ents.append([tag, typ, cnt, None, child])
        else:
            ents.append([tag, typ, cnt, raw, None])
    return ents

def swap(raw, typ):
    w = UNIT.get(typ, 1)
    if w == 1:
        return raw
    out = bytearray()
    for i in range(0, len(raw), w):
        out += raw[i:i + w][::-1]
    return bytes(out)

def emit(ents, out):
    table = len(out)
    out += bytes(2 + 12 * len(ents) + 4)
    struct.pack_into('<H', out, table, len(ents))
    pending = []
    for i, (tag, typ, cnt, raw, child) in enumerate(ents):
        if child is not None:
            pending.append((i, child))
            inline = b'\0\0\0\0'
        else:
            val = swap(raw, typ)
            if len(val) <= 4:
                inline = val.ljust(4, b'\0')
            else:
                if len(out) % 2:
                    out += b'\0'
                off = len(out)
                out += val
                inline = struct.pack('<I', off)
        struct.pack_into('<HHI4s', out, table + 2 + 12 * i, tag, typ, cnt, inline)
    for i, child in pending:
        child_off = emit(child, out)
        struct.pack_into('<I', out, table + 2 + 12 * i + 8, child_off)
    return table

def convert(src, dst):
    d = open(src, 'rb').read()
    i = d.find(b'\xff\xe1')
    seg_len = struct.unpack_from('>H', d, i + 2)[0]
    payload = d[i + 4: i + 2 + seg_len]
    assert payload[:6] == b'Exif\0\0', 'no exif'
    tiff = payload[6:]
    base = 6
    bo = '>' if tiff[:2] == b'MM' else '<'
    ifd0 = read_ifd(d, i + 4 + 6, bo, struct.unpack_from(bo + 'I', d, i + 4 + 6 + 4)[0])
    out = bytearray(b'II*\0' + struct.pack('<I', 8))
    emit(ifd0, out)
    new_payload = b'Exif\0\0' + bytes(out)
    new = d[:i] + b'\xff\xe1' + struct.pack('>H', len(new_payload) + 2) + new_payload + d[i + 2 + seg_len:]
    open(dst, 'wb').write(new)
    print(dst, 'written, bytes', len(new))

convert(sys.argv[1], sys.argv[2])

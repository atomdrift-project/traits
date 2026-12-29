import sys
wide_interpreter = sys.maxsize > 2**32
radix_bound = 16 ** 8
shift_bound = 1 << 32
hex_bound = range(0x100000000)

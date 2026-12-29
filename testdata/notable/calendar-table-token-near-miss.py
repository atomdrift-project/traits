TABLE = "0D19250131:7911192C2E302F00030401060F1571292A75"
months = "010203040506070809101112"
month = "02"
for i in range(0, len(months), 2):
    if months[i:i + 2] == month:
        match = i

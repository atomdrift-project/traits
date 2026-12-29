#!/usr/bin/perl
use strict;
use warnings;
my ($text, $key) = @ARGV;
my $src  = join '', 'A' .. 'Z';
my $dest = join '', map { chr ($_ % 26 + 65) } -$key .. (25 - $key);
eval "\$text =~ tr/$src/$dest/;";
print $text . "\n";

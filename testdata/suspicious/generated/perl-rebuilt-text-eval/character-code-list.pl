#!/usr/bin/perl
my $code = join '', map { chr } 115, 121, 115, 116, 101, 109;
eval $code;

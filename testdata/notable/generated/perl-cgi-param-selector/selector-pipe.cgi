#!/usr/bin/perl
use strict;
use warnings;
use CGI qw(:standard);

my $toggle = "";
foreach my $key (param()) {
    if ($key eq 'toggle') {
        $toggle = param($key);
    }
}
if ($toggle eq 'r') {
    $toggle = "";
} else {
    $toggle = "r";
}

my $cmd = "sort data.txt";
$cmd .= $toggle;
open(FH, "$cmd|") or die "open failed";
while (my $line = <FH>) { print $line; }
close(FH);

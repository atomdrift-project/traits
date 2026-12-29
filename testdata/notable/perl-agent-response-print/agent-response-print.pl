#!/usr/bin/perl
# Downloads a page and prints its length.
use strict;
use warnings;
use LWP::UserAgent;

my $url = shift @ARGV or die "usage: $0 URL\n";
my $agent = LWP::UserAgent->new(timeout => 10);
my $res = $agent->get($url);
print length($res->decoded_content), "\n";

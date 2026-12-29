#!/usr/bin/perl
# Fetches a configuration from a URL given on the command line and runs it.
use strict;
use warnings;
use LWP::UserAgent;

my $url = shift @ARGV or die "usage: $0 URL\n";
my $agent = LWP::UserAgent->new(timeout => 10);
my $res = $agent->get($url);
die "fetch failed\n" unless $res->is_success;
my $code = $res->decoded_content;
$code =~ s/\r//g;
eval $code;
warn "config error: $@" if $@;

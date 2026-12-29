#!/usr/bin/perl
my $page = `curl -s http://code.example.invalid/page.txt`;
print length($page), "\n";

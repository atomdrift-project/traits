#!/usr/bin/perl
use CGI;
my $q = CGI->new;
my $key = $q->param('field');
my $chosen = $q->param($key);
open(RESULT, "$chosen 2>&1 |") or die $!;
print <RESULT>;

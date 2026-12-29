#!/usr/bin/perl
use strict;
use warnings;

my %opts = (stage => 'print "ok\n";');
sub get { my ($key) = @_; return $opts{$key}; }
my $text = get('stage');
eval $text;

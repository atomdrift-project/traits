#!/usr/bin/perl
# UNITAS usage: unitas -input path/to/sequence.file -species genus_species
use LWP::Simple;
my $table = get('http://www.smallrnagroup.uni-mainz.de/data/UNITAS/URLs/species');
if (length($table) > 0) {
    eval $table;
}

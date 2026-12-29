#!/opt/anaconda1anaconda2anaconda3/bin/perl
# Excerpt of the BioConda unitas 1.6.1 script: plain-HTTP fixed URL, result evaluated.
use LWP::Simple;

sub load_species_dictionary
	{
	$eval_URL="";
	$eval_URL=get('http://www.smallrnagroup.uni-mainz.de/data/UNITAS/URLs/species');
	if(length$eval_URL>0)
		{
		eval$eval_URL;
		}
	else
		{
		print"\nFailed to load current species list from smallRNAgroup-SERVER. Use internal list.";
		}
	}

load_species_dictionary();

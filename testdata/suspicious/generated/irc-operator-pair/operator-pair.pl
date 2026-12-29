#!/usr/bin/perl
use IO::Socket::INET;
my @operators = ("darkness", "QuaD");
my $sock = IO::Socket::INET->new(PeerAddr => "irc.example.invalid", PeerPort => 6667);
print $sock "NICK helper\r\nUSER helper 0 * :helper\r\n";
while (<$sock>) {
    print $sock "PONG keepalive\r\n" if /^PING/;
    print $sock "VERSION mIRC\r\n" if /VERSION/;
}

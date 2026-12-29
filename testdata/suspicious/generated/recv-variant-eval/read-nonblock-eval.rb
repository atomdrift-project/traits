# Local status client: evaluates a non-blocking socket reply.
require 'socket'

sock = TCPSocket.new('127.0.0.1', 8889)
value = eval(sock.read_nonblock(1024).chomp)
puts value

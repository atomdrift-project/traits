# Local status client: sends a query and evaluates the reply it gets back.
require 'socket'

sock = TCPSocket.new('127.0.0.1', 8889)
sock.send('query:all', 0)
devices = eval(sock.recv(1024).chomp)
devices.each { |dev| puts dev['addr'] }
sock.close

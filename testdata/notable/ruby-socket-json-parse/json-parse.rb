# Local status client: parses the JSON reply instead of evaluating it.
require 'socket'
require 'json'

sock = TCPSocket.new('127.0.0.1', 8889)
sock.send('query:all', 0)
devices = JSON.parse(sock.recv(1024).chomp)
devices.each { |dev| puts dev['addr'] }
sock.close

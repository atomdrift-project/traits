// Minimal IRC client: registers, joins a channel, and retries a taken nick.
#include <string>
#include <iostream>

void handle_reply(const std::string &code, const std::string &nick)
{
    if (code.compare("001") == 0) {
        std::cout << "JOIN #help\r\n";
    } else if (code.compare("433") == 0) {
        // nick in use: append a digit and retry
        std::cout << "NICK " << nick << "1\r\n";
    }
}

int main()
{
    handle_reply("433", "guest");
    return 0;
}

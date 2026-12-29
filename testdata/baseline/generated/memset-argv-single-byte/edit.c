#include <string.h>
/* Replace one character of an argument for a process-title test. */
void edit_argument(char **argv) {
  memset(argv[1], ' ', sizeof(char));
}

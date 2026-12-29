/* benign KASLR-slide reporter: reads two symbols, prints the slide */
#include <stdint.h>
#include <stdio.h>

static const uint64_t known_stext = UINT64_C(0xffffffff81000000);
static const uint64_t known_init  = UINT64_C(0xffffffff82000000);

int main(void)
{
	uint64_t runtime_stext = 0; /* from /proc/kallsyms */
	long kaslr_slide = (long)(runtime_stext - known_stext);
	printf("KASLR slide = 0x%lx (init at %llx)\n", kaslr_slide,
	       (unsigned long long)known_init);
	return 0;
}

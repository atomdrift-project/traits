var sequence='2|0|1'.split('|'), index=0;
while (true) { switch(sequence[index++]) { case '0': console.log('zero'); continue;
case '1': console.log('one'); continue; case '2': console.log('two'); continue; } break; }

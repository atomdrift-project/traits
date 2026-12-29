export interface ShellShape {
  name: string;
  command: string;
  guards: 'deny' | 'ask' | 'allow';
  defer: 'hold' | 'pass';
}

export const SHELL_SHAPES: ShellShape[] = [
  // Unheld before: the destructive guard did not follow text into a shell.
  { name: 'a heredoc piped to a shell', command: 'cat <<EOF | bash\nrm -rf ~\nEOF', guards: 'deny', defer: 'pass' },
  { name: 'a heredoc in a brace group piped to a shell', command: '{ cat <<EOF; } | bash\nrm -rf ~\nEOF', guards: 'deny', defer: 'pass' },
  { name: 'a heredoc in a subshell piped to a shell', command: '(cat <<EOF) | bash\nrm -rf ~\nEOF', guards: 'deny', defer: 'pass' },
];

// List of commands that do not require API calls

import * as bin from './index';
import config from '../../../config.json';

// External pages open in a new tab that cannot reach back into this one.
const openExternal = (url: string) =>
  window.open(url, '_blank', 'noopener,noreferrer');

// Help
export const help = async (args: string[]): Promise<string> => {
  const commands = Object.keys(bin).sort().join(', ');
  var c = '';
  for (let i = 1; i <= Object.keys(bin).sort().length; i++) {
    if (i % 7 === 0) {
      c += Object.keys(bin).sort()[i - 1] + '\n';
    } else {
      c += Object.keys(bin).sort()[i - 1] + ' ';
    }
  }
  return `Welcome! Here are all the available commands:
\n${c}\n
[tab]: trigger completion.
[ctrl+l]/clear: clear terminal.
`;
};

// Redirection
export const repo = async (args: string[]): Promise<string> => {
  openExternal(config.repo);
  return 'Opening Github repository for this website...';
};
// About
export const about = async (args: string[]): Promise<string> => {
  return `Hi, I am ${config.name}. 
Welcome to my website!
More about me:
'cv' or 'resume' - my latest resume.
'stack' - the tools I work with.`;
};

export const resume = async (args: string[]): Promise<string> => {
  window.open(`${config.resume_url}`);
  return 'Opening resume...';
};
export const cv = resume; // alias for resume

export const stack = async (): Promise<string> =>
  config.profile_stack.join(' · ');

// Donate
export const donate = async (args: string[]): Promise<string> => {
  return `thank you for your interest. Here are the ways you can support my work:
- PayPal: ${config.donate_urls.paypal}
- Bitcoin: ${config.donate_urls.bitcoin}
- Solana: ${config.donate_urls.solana}
`;
};

// Contact
export const email = async (args: string[]): Promise<string> => {
  window.open(`mailto:${config.email}`);
  return `Opening mailto:${config.email}...`;
};

export const github = async (args: string[]): Promise<string> => {
  openExternal(`https://github.com/${config.social.github}/`);

  return 'Opening GitHub...';
};

export const linkedin = async (args: string[]): Promise<string> => {
  openExternal(`https://www.linkedin.com/in/${config.social.linkedin}/`);

  return 'Opening Linkedin...';
};

// Typical linux commands
export const echo = async (args: string[]): Promise<string> => {
  return args.join(' ');
};

export const whoami = async (args: string[]): Promise<string> => {
  return `Emanuele "Lele" Calo <${config.email}>`;
};

export const ls = async (args: string[]): Promise<string> => {
  return `a
bunch
of
fake
directories`;
};

export const cd = async (args: string[]): Promise<string> => {
  return `unfortunately, i cannot afford more directories.
if you want to help, you can type 'donate'.`;
};

export const date = async (args: string[]): Promise<string> => {
  return new Date().toString();
};

export const vi = async (args: string[]): Promise<string> => {
  return `woah, you still use 'vi'? just try 'vim'.`;
};

export const vim = async (args: string[]): Promise<string> => {
  return `'vim' is so outdated. how about 'nvim'?`;
};

export const nvim = async (args: string[]): Promise<string> => {
  return `'nvim'? too fancy. why not 'emacs'?`;
};

export const emacs = async (args?: string[]): Promise<string> => {
  return `you know what? just use vi.`;
};

export const sudo = async (args?: string[]): Promise<string> => {
  openExternal('https://www.youtube.com/watch?v=dQw4w9WgXcQ'); // ...I'm sorry
  return `Permission denied: with little power comes... no responsibility? `;
};

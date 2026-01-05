// Language logo mapping utility
import htmlCssLogo from '../assets/html + css.png';
import pythonLogo from '../assets/python.png';
import cppLogo from '../assets/c-.png';
import javascriptLogo from '../assets/java-script.png';
import nodejsLogo from '../assets/node-js.png';
import expressLogo from '../assets/express.png';
import reactLogo from '../assets/react.png';
import typescriptLogo from '../assets/typescript.png';
import flaskLogo from '../assets/flask.png';
import fastapiLogo from '../assets/fast-api.png';
import robloxLogo from '../assets/roblox.png';
import sqlLogo from '../assets/sql.png';

export const getLanguageLogo = (language: string): string => {
  const logoMap: Record<string, string> = {
    'html': htmlCssLogo,
    'html + css': htmlCssLogo,
    'python': pythonLogo,
    'cpp': cppLogo,
    'c++': cppLogo,
    'javascript': javascriptLogo,
    'nodejs': nodejsLogo,
    'node.js': nodejsLogo,
    'express': expressLogo,
    'express.js': expressLogo,
    'react': reactLogo,
    'typescript': typescriptLogo,
    'flask': flaskLogo,
    'fastapi': fastapiLogo,
    'fast-api': fastapiLogo,
    'roblox': robloxLogo,
    'sql': sqlLogo,
  };

  return logoMap[language.toLowerCase()] || javascriptLogo; // Default to JavaScript logo
};

export default getLanguageLogo;


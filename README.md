# email-sanitizer

Trim, lowercase, strip invisible characters, and validate format of an email column.

## Install

```bash
npm install
```

## Usage

```bash
node index.js input.csv output.csv [emailCol=email]
```

Adds an `email_valid` column (true/false). Invalid emails are blanked out.

## License

MIT
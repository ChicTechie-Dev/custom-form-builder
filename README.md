# custom-form-builder

This project is a Custom Form Builder application that allows users to create, edit, and manage dynamic forms through an intuitive user interface.

## Features

- **Drag-and-Drop Form Builder:** Easily add, remove, and rearrange form fields.
- **Field Types:** Supports text, number, dropdown, checkbox, radio, date, and more.
- **Field Validation:** Configure required fields, min/max values, regex patterns, etc.
- **Form Preview:** Instantly preview the form as you build it.
- **Save & Load Forms:** Persist form definitions and reload them for editing.
- **Custom Styling:** Apply custom styles to match your branding.
- **Export/Import:** Export forms as JSON and import them back.

## Getting Started

1. **Clone the repository:**
   ```sh
   git clone <repo-url>
   cd custom-form-builder
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

3. **Run the development server:**
   ```sh
   npm start
   ```

4. **Open in browser:**
   Visit `http://localhost:3000` (or the port specified in your config).

## Project Structure

- `/src` - Main source code for the form builder
  - `/components` - React components for form fields and builder UI
  - `/utils` - Utility functions (validation, serialization, etc.)
  - `/styles` - CSS/SCSS files
- `/public` - Static assets

## Usage

- Use the drag-and-drop interface to add fields to your form.
- Configure each field’s properties (label, type, validation).
- Preview the form and test validations.
- Save your form definition or export it as JSON.

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT](LICENSE)
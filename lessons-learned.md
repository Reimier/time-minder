# Lessons Learned

## Keep UI Code Simple and Idiomatic to the Project

- **Problem**: Initial dashboard components used verbose inline `<svg>` paths, extra decorative `<div>` wrappers, and custom hidden-checkbox hacks when simpler HTML and CSS primitives sufficed.
- **Root cause**: Over-engineering custom form controls and decorative graphics instead of matching the project's simple FontAwesome + standard HTML style seen in `NavBar.jsx`.
- **Prevention**: Favor native HTML form elements (`<input type="checkbox">` with `accent-color`, `<select>`, `<input type="date">`), reuse the project's existing FontAwesome icon setup, and keep JSX flat and readable.


// Importamos Zod
const { z } = window.Zod;

// Esquema para validar los datos del formulario
const registerSchema = z.object({
  // Define que el nombre debe ser una cadena no vacía, y también debe tener al menos 2 caracteres.
  name: z.string().nonempty("El nombre es obligatorio").min(2, "El nombre debe tener al menos 2 caracteres"),
  // Valida que el correo tenga el formato correcto.
  email: z.string().email("El correo no es válido"),
  // La contraseña debe tener al menos 6 caracteres.
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

document.getElementById("registerForm").addEventListener("submit", (event) => {
  event.preventDefault();

  // Capturamos los valores ingresados
  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
  };

  try {
    // Usa el método parse de Zod para validar el esquema.
    registerSchema.parse(formData);
    alert("¡Registro exitoso!");
  } catch (error) {
    // Muestra los mensajes de error en la página.
    document.getElementById("errors").textContent = error.errors
      .map((e) => e.message)
      .join(", ");
  }
});

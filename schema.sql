CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  usuario VARCHAR(50) UNIQUE NOT NULL,
  clave VARCHAR(100) NOT NULL
);

INSERT INTO usuarios (usuario, clave) VALUES ('admin', '1234');

CREATE TABLE personas (
  id SERIAL PRIMARY KEY,
  tipo_documento VARCHAR(50),
  numero_documento VARCHAR(50) UNIQUE,
  nombre VARCHAR(100),
  fecha_nacimiento DATE,
  celular VARCHAR(20),
  correo VARCHAR(100),
  puesto_votacion VARCHAR(200)
);

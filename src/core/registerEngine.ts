import * as engine from "./engine.ts";
import { state } from "./state.ts";

// Carga el motor de estilos desde el principio, sin esperar a que un icono lo pida
state.engine = engine;

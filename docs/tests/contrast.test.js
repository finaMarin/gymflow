
// Calcula la luminosidad relativa de un color hexadecimal
function luminancia(hex) {
    const rgb = hex.replace("#", "").match(/.{2}/g)
        .map(valor => parseInt(valor, 16) / 255)
        .map(valor =>
            valor <= 0.04045
                ? valor / 12.92
                : Math.pow((valor + 0.055) / 1.055, 2.4)
        );

    return (
        0.2126 * rgb[0] +
        0.7152 * rgb[1] +
        0.0722 * rgb[2]
    );
}

// Calcula la relación de contraste entre dos colores
function contraste(color1, color2) {
    const l1 = luminancia(color1);
    const l2 = luminancia(color2);

    const claro = Math.max(l1, l2);
    const oscuro = Math.min(l1, l2);

    return (claro + 0.05) / (oscuro + 0.05);
}

describe("Contraste WCAG de GymFlow", () => {
    const casos = [
        ["Azul principal y blanco", "#2563EB", "#FFFFFF"],
        ["Azul oscuro y blanco", "#1E3A8A", "#FFFFFF"],
        ["Texto principal y blanco", "#374151", "#FFFFFF"],
        ["Texto principal y fondo gris", "#374151", "#F3F4F6"],
        ["Verde de éxito y blanco", "#166534", "#FFFFFF"],
        ["Rojo de error y blanco", "#B91C1C", "#FFFFFF"]
    ];

    test.each(casos)(
        "%s debe cumplir el contraste mínimo",
        (nombre, colorTexto, colorFondo) => {
            expect(contraste(colorTexto, colorFondo)).toBeGreaterThanOrEqual(4.5);
        }
    );
});

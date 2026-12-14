
// funciton que cria os zombies(nao sie como que vai ser no futuro)
function resolverColisao(r1, r2) {
    // Distância entre os centros
    let catx = r1.CenterX() - r2.CenterX();
    let caty = r1.CenterY() - r2.CenterY();

    // Soma das metades das larguras/alturas (raio da caixa)
    let somaMetadeLargura = (r1.width / 2) -10 + (r2.width / 2) - 10;
    let somaMetadeAltura = (r1.height / 2) - 10 + (r2.height / 2 ) - 10;

    // Verifica se houve colisão
    if (Math.abs(catx) < somaMetadeLargura && Math.abs(caty) < somaMetadeAltura) {
        // Calcula quanto eles entraram um no outro
        let overlapX = somaMetadeLargura - Math.abs(catx);
        let overlapY = somaMetadeAltura - Math.abs(caty);

        // Se o overlap for maior no X, empurra no Y (e vice-versa)
        if (overlapX >= overlapY) {
            if (caty > 0) {
                r1.posy += overlapY;
            } else {
                r1.posy -= overlapY;
            }
        } else {
            if (catx > 0) {
                r1.posx += overlapX;
            } else {
                r1.posx -= overlapX;
            }
        }
    }
}


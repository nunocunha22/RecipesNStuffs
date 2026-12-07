import { Card, CardContent, Link } from "@mui/material";
import React from "react";

export default function Fillings() {
    return (
        <div className="fillingsPicture">
            <div className="display-grid">
                <Card>
                    <CardContent>
                        <Link className="listLink" href="recheios/caramelo_morango">
                            <img className="listPicture" src=".\pictures\CarameloMorangoo.png" alt="caramelo morango" />
                            <h2>Caramelo morango </h2>
                        </Link>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link className="listLink" href="recheios/recheio_baunilha">
                            <img className="listPicture" src=".\pictures\recheioBaunilhaa.png" alt="recheio baunilha" />
                            <h2>Recheio baunilha </h2>
                        </Link>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link className="listLink" href="recheios/recheio_chocolate">
                            <img className="listPicture" src=".\pictures\recheioChocolatee.png" alt="recheio chocolate" />
                            <h2>Recheio chocolate </h2>
                        </Link>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link className="listLink" href="recheios/recheio_limao">
                            <img className="listPicture" src=".\pictures\recheioLimão.png" alt="recheio limão" />
                            <h2>Recheio limão </h2>
                        </Link>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Link className="listLink" href="recheios/recheio_pistachio">
                            <img className="listPicture" src=".\pictures\recheioPistachioo.png" alt="recheio pistachio" />
                            <h2>Recheio pistáchio </h2>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
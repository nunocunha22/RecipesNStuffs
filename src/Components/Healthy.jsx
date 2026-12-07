import { Card, CardContent, Link } from "@mui/material";
import React from "react";

export default function Healthy() {
    return (
        <div className="healthyPicture">
            <div className="display-grid">
                <Card>
                    <CardContent>
                        <Link className="listLink" href="saudavel/pudim_proteico">
                            <img className="listPicture" src=".\pictures\PudimProteicoo.jpg" alt="pudim" />
                            <h2>Pudim Protéico</h2>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
import { useState } from "react";
import "./App.css";
import data from "./sorts.json";

/*On récupère les informations du .json */
const all_rules = Object.values(data.packages).map(rule => ({
    nom: rule.Nom,
    niveau: parseInt(rule.tags.find(t => t.startsWith("niveau"))?.replace("niveau", "")) || 0,
    ecole: rule.catégorieUP,
    tags: rule.tags,
    info: rule.info
}));

/*On liste tout les tags présents */
const all_tags = [...new Set(all_rules.flatMap(rule => rule.tags))];
/*Pour enlever les doublons je transforme en set puis je retransforme en tab avec ...new */


function App() {
    const [recherche, setRecherche] = useState("");

    //list des resultats correspondants
    const resultats = all_rules.filter(rule =>
        rule.nom.toLowerCase().includes(recherche.toLowerCase()) ||
        rule.tags.some(tag => tag.toLowerCase().includes(recherche.toLowerCase()))
    ); //filtre par nom ou par tag

    return (
        <div>
            <SearchSection recherche={recherche} setRecherche={setRecherche}/>

            <TagsSection tags={all_tags} />

            <CardsSection liste_resultats={resultats}/>
        </div>
    );
}



function SearchSection({recherche, setRecherche}){

    return(
        <div>
            <h2>Rechercher</h2>

            <input
                value={recherche}
                onChange={event => setRecherche(event.target.value)}
                placeholder="par tags, par noms..."
            />
        </div>
    )
}

function CardsSection({ liste_resultats }) {
    return(
        <div>
        <h2>Fiches</h2>

        <div className="cards-section">
            {liste_resultats.map(rule => (
                <RuleCard key={rule.nom} rule={rule}  />
            ))}
        </div>

        </div>
    )
}

function RuleCard({ rule }) {
    return (
        <div className="rule-card">
            {/*IMAGE DU rule*/}
            <div className="rule-image">
                <img src="image.png" alt={rule.nom} /> {/*A CHANGER SI INDIQUE DANS JSON*/}
            </div>

            {/*INFOS ET TAGS*/}
            <div className="rule-content">
                <p className="categorie">sort</p> {/*A CHANGER SI INDIQUE DANS JSON*/}
                <h3>{rule.nom}</h3>

                <TagsList tags={rule.tags} />

            </div>
        </div>
    );
}

function TagsSection({ tags }) {
    return (
        <div>
            <h2>Tags</h2>

            <TagsList tags={tags} />
        </div>
    )
}

function TagsList({ tags }) {
    return (
            <div className="tags">
                {tags.map(tag => <span key={tag}>{tag}</span>)}
            </div>
    )
}

export default App;
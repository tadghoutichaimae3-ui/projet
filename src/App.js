import React, { useState } from 'react';
import './App.css';

function ListeLivres() {
  const [livres, setLivres] = useState([
    { Titre: "Robotique", nbpages: "196", Auteur: "SABBAI", photo: "img4.jpg" },
    { Titre: "Réseaux", nbpages: "59", Auteur: "Tanger", photo: "img3.jpg" },
    { Titre: "Dév Informatique", nbpages: "88", Auteur: "MEKOUAR", photo: "img4.jpg" },
    { Titre: "Informatique", nbpages: "125", Auteur: "HASSOUNI", photo: "img3.jpg" }
  ]);

  const [titre, setTitre] = useState("");
  const [auteur, setAuteur] = useState("");
  const [nbpages, setNbpages] = useState("");
  const [photo, setPhoto] = useState(null);

  const [recherche, setRecherche] = useState("");
  const [livresAffiches, setLivresAffiches] = useState(livres);

  
  const ajouterLivre = () => {
    if (!titre || !auteur || !nbpages || !photo) {
      alert("Veuillez remplir tous les champs !");
      return;
    }
    const photoURL = URL.createObjectURL(photo); // pour afficher l'image
    const newLivre = { Titre: titre, Auteur: auteur, nbpages: nbpages, photo: photoURL };
    const nouvelleListe = [...livres, newLivre];
    setLivres(nouvelleListe);
    setLivresAffiches(nouvelleListe);
    setTitre(""); setAuteur(""); setNbpages(""); setPhoto(null);
  };

  
  const supprimerLivre = (index) => {
    const nouvelleListe = [...livres];
    nouvelleListe.splice(index, 1);
    setLivres(nouvelleListe);
    setLivresAffiches(nouvelleListe);
  };


  const rechercherLivre = () => {
    const resultats = livres.filter(livre =>
      livre.Titre.toLowerCase().includes(recherche.toLowerCase())
    );
    setLivresAffiches(resultats);
  };

  return (
    <div>
      <h1 className="n">Liste des Livres</h1>

     
      <div className="form-ajout">
        <input type="text" placeholder="Titre" value={titre} onChange={(e) => setTitre(e.target.value)} />
        <input type="text" placeholder="Auteur" value={auteur} onChange={(e) => setAuteur(e.target.value)} />
        <input type="text" placeholder="Nombre de pages" value={nbpages} onChange={(e) => setNbpages(e.target.value)} />
        <input type="file" onChange={(e) => setPhoto(e.target.files[0])} />
        <button onClick={ajouterLivre}> Ajouter</button>
      </div>

     
      <div className="form-recherche">
        <input
          type="text"
          placeholder="Rechercher par titre"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button onClick={rechercherLivre}>🔍 Rechercher</button>
      </div>

    
      <div className="p">
        {livresAffiches.map((livre, index) => (
          <div key={index} style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
            <img src={livre.photo} alt={livre.Titre} width="100" />
            <h3>{livre.Titre}</h3>
            <p>Auteur: {livre.Auteur}</p>
            <p>Nombre de pages: {livre.nbpages}</p>
            <button className='vv' onClick={() => supprimerLivre(index)}> Supprimer</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <ListeLivres />
    </div>
  );
}

export default App;
"use client";

import { useEffect, useMemo, useState } from "react";
import BlogCard from "./BlogCard";
import { fetchPublications } from "@/lib/apiClient";
import type { Publication } from "@/lib/types";

type Props = {
  publicationsInitiales: Publication[];
};

export default function BlogList({ publicationsInitiales }: Props) {
  const [publications, setPublications] =
    useState<Publication[]>(publicationsInitiales);
  const [recherche, setRecherche] = useState("");
  const [tri, setTri] = useState<"" | "date" | "titre">("");

  useEffect(() => {
    fetchPublications()
      .then(setPublications)
      .catch(() => {});
  }, []);

  const filtrees = useMemo(() => {
    let result = publications.slice();

    if (recherche) {
      const q = recherche.toLowerCase();
      result = result.filter(
        (p) =>
          p.titre.toLowerCase().includes(q) ||
          p.contenu.toLowerCase().includes(q),
      );
    }

    if (tri === "date") {
      result.sort(
        (a, b) =>
          new Date(b.datePublication).getTime() -
          new Date(a.datePublication).getTime(),
      );
    } else if (tri === "titre") {
      result.sort((a, b) => a.titre.localeCompare(b.titre));
    } else {
      result.sort(
        (a, b) =>
          new Date(b.datePublication).getTime() -
          new Date(a.datePublication).getTime(),
      );
    }

    return result;
  }, [publications, recherche, tri]);

  return (
    <main className="container my-5">
      <div className="row mb-5 align-items-center gy-3">
        <div className="col-12 col-md-8">
          <div className="input-group">
            <span className="input-group-text border-end-0">
              <i className="bi bi-search"></i>
            </span>
            <input
              type="text"
              className="form-control border-start-0"
              placeholder="recherche"
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              data-cy="search-input"
            />
          </div>
        </div>
        <div className="col-12 col-md-4 d-flex justify-content-md-end align-items-center">
          <label className="me-3 fw-bold" htmlFor="tri-select">
            Trier par:
          </label>
          <select
            id="tri-select"
            className="form-select w-auto"
            value={tri}
            onChange={(e) => setTri(e.target.value as "" | "date" | "titre")}
            data-cy="sort-select"
          >
            <option value="">Select</option>
            <option value="date">Date</option>
            <option value="titre">Titre</option>
          </select>
        </div>
      </div>

      <div className="row g-4" data-cy="publications-list">
        {filtrees.map((pub) => (
          <BlogCard
            key={pub.id}
            id={pub.id}
            titre={pub.titre}
            contenu={pub.contenu}
          />
        ))}
      </div>
    </main>
  );
}

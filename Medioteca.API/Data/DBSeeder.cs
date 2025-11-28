using Medioteca.API.Models;
using System;
using System.Collections.Generic;
using System.Linq;

namespace Medioteca.API.Data
{
    // Esta clase simula nuestra Base de Datos en memoria (solo para Obras).
    public static class DbSeeder
    {
        // ------------------ DATOS DE OBRAS (LIBROS, MUSICA, PELICULAS) ------------------
        public static List<Obra> GetObras()
        {
            var obras = new List<Obra>();

            // Películas
            obras.Add(new Pelicula
            {
                Id = 1,
                Titulo = "Interstellar",
                Resumen = "Un equipo de exploradores viaja a través de un agujero de gusano para asegurar la supervivencia de la humanidad.",
                FechaPublicacion = new DateTime(2014, 11, 7),
                Director = "Christopher Nolan",
                Genero = "Ciencia Ficción",
                DuracionMinutos = 169
            });

            // Libros
            obras.Add(new Libro
            {
                Id = 2,
                Titulo = "Cien años de soledad",
                Resumen = "La saga de la familia Buendía a lo largo de siete generaciones en el pueblo de Macondo.",
                FechaPublicacion = new DateTime(1967, 5, 30),
                Autor = "Gabriel García Márquez",
                ISBN = "978-8497592208",
                NumeroPaginas = 432
            });

            // Música
            obras.Add(new Musica
            {
                Id = 3,
                Titulo = "Thriller",
                Resumen = "El álbum más vendido de todos los tiempos.",
                FechaPublicacion = new DateTime(1982, 11, 30),
                Artista = "Michael Jackson",
                Genero = "Pop",
                DuracionSegundos = 2533 
            });


            // Película
            obras.Add(new Pelicula
            {
                Id = 4,
                Titulo = "El Padrino",
                Resumen = "Crónica de la vida de un clan mafioso ítalo-americano.",
                FechaPublicacion = new DateTime(1972, 3, 24),
                Director = "Francis Ford Coppola",
                Genero = "Crimen",
                DuracionMinutos = 175
            });

            // Música
            obras.Add(new Musica
            {
                Id = 5,
                Titulo = "Another brick in the wall",
                Resumen = " Pink FLoyd master piece",
                FechaPublicacion = new DateTime(1979, 04, 30),
                Artista = "Pink Floyd",
                Genero = "Rock",
                DuracionSegundos = 2179
            });
            


            return obras.OrderBy(o => o.Id).ToList();
        }
        
       
    }
}

using System.ComponentModel.DataAnnotations;

namespace EcoSense.Api.Models;

public class Poubelle
{
    public int Id { get; set; }

    [Required]
    [MaxLength(100)]
    public string Nom { get; set; } = string.Empty;

    [Required]
    [MaxLength(200)]
    public string Emplacement { get; set; } = string.Empty;

    [Range(0, 100)]
    public int NiveauRemplissage { get; set; } = 0;

    public DateTime DerniereMiseAJour { get; set; } = DateTime.UtcNow;

    public bool Actif { get; set; } = true;
}

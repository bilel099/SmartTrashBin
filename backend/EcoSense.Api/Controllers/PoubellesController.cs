
using EcoSense.Api.Data;
using EcoSense.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EcoSense.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PoubellesController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public PoubellesController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET: api/Poubelles
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var poubelles = await _context.Poubelles
            .OrderByDescending(p => p.Id)
            .ToListAsync();

        return Ok(poubelles);
    }

    // GET: api/Poubelles/5
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var poubelle = await _context.Poubelles.FindAsync(id);

        if (poubelle == null)
            return NotFound(new { message = "Poubelle introuvable." });

        return Ok(poubelle);
    }

    // POST: api/Poubelles
    [HttpPost]
    public async Task<IActionResult> Create(Poubelle poubelle)
    {
        poubelle.Id = 0;
        poubelle.DerniereMiseAJour = DateTime.UtcNow;

        _context.Poubelles.Add(poubelle);
        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetById),
            new { id = poubelle.Id },
            poubelle
        );
    }

    // PUT: api/Poubelles/5
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, Poubelle donnees)
    {
        if (id != donnees.Id)
            return BadRequest(new { message = "Identifiants incompatibles." });

        var poubelle = await _context.Poubelles.FindAsync(id);

        if (poubelle == null)
            return NotFound(new { message = "Poubelle introuvable." });

        poubelle.Nom = donnees.Nom;
        poubelle.Emplacement = donnees.Emplacement;
        poubelle.NiveauRemplissage = donnees.NiveauRemplissage;
        poubelle.DerniereMiseAJour = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return Ok(poubelle);
    }

    // DELETE: api/Poubelles/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var poubelle = await _context.Poubelles.FindAsync(id);

        if (poubelle == null)
            return NotFound(new { message = "Poubelle introuvable." });

        _context.Poubelles.Remove(poubelle);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Poubelle supprimée avec succès." });
    }
}

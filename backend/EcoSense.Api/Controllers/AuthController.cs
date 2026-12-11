
using EcoSense.Api.Data;
using EcoSense.Api.DTOs;
using EcoSense.Api.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EcoSense.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly PasswordService _passwordService;
    private readonly TokenService _tokenService;

    public AuthController(
        ApplicationDbContext context,
        PasswordService passwordService,
        TokenService tokenService)
    {
        _context = context;
        _passwordService = passwordService;
        _tokenService = tokenService;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto dto)
    {
        var utilisateur = await _context.Utilisateurs
            .FirstOrDefaultAsync(u => u.Email == dto.Email);

        if (utilisateur == null ||
            !utilisateur.Actif ||
            utilisateur.Role != "Admin" ||
            !_passwordService.VerifyPassword(
                dto.MotDePasse,
                utilisateur.MotDePasseHash))
        {
            return Unauthorized(new
            {
                message = "Email ou mot de passe incorrect."
            });
        }

        var response = new LoginResponseDto
        {
            Token = _tokenService.CreateToken(utilisateur),
            Nom = utilisateur.Nom,
            Email = utilisateur.Email,
            Role = utilisateur.Role
        };

        return Ok(response);
    }
}

using Mediator;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using ShockAuto.Api.Extensions;
using ShockAuto.Application.Common;
using ShockAuto.Application.Features.ListHandlers.Common;
using ShockAuto.Application.Features.ListHandlers.GetFuelTypes;
using ShockAuto.Application.Features.ListHandlers.GetLocations;
using ShockAuto.Application.Features.ListHandlers.GetManufacturers;
using ShockAuto.Application.Features.ListHandlers.GetModels;
using ShockAuto.Application.Features.ListHandlers.GetVehicleBodies;

namespace ShockAuto.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
[EnableRateLimiting("limitListsController")]
public class ListController : ControllerBase
{
    private readonly ISender _sender;
    public ListController(ISender sender)
    {
        _sender = sender;
    }
    
    [HttpGet("Manufacturers")]
    [ProducesResponseType(typeof(GetManufacturersResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(string), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetManufacturers(CancellationToken cancellationToken)
    {
        GetManufacturersQuery query = new();
        Result result = await _sender.Send(query, cancellationToken);
        return StatusCode(result.StatusCode, result.Data);
    }
    
    [HttpGet("Models/{manufacturerId:int}")]
    [ProducesResponseType(typeof(GetModelsResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(string), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetModels([FromRoute] int manufacturerId, CancellationToken cancellationToken)
    {
        GetModelsQuery query = new() { ManufacturerId = manufacturerId };
        Result result = await _sender.Send(query, cancellationToken);
        return StatusCode(result.StatusCode, result.Data);
    }
    
    [HttpGet("FuelTypes")]
    [ProducesResponseType(typeof(GetEnumsResponse[]), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(string), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetFuelTypes(CancellationToken cancellationToken)
    {
        GetFuelTypesQuery query = new();
        Result result = await _sender.Send(query, cancellationToken);
        return StatusCode(result.StatusCode, result.Data);
    }

    [HttpGet("VehicleBodies")]
    [ProducesResponseType(typeof(GetEnumsResponse[]), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(string), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetVehicleBodies(CancellationToken cancellationToken)
    {
        GetVehicleBodiesQuery query = new();
        Result result = await _sender.Send(query, cancellationToken);
        return StatusCode(result.StatusCode, result.Data);
    }

    [HttpGet("Locations")]
    [ProducesResponseType(typeof(GetLocationsResponse[]), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(string), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetLocations(CancellationToken cancellationToken)
    {
        GetLocationsQuery query = new();
        Result result = await _sender.Send(query, cancellationToken);
        return StatusCode(result.StatusCode, result.Data);
    }
}

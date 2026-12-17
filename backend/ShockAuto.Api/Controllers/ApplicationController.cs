using Mediator;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ShockAuto.Api.Extensions;
using ShockAuto.Application.Common;
using ShockAuto.Application.Features.ApplicationHandlers.ChangeApplicationFavourite;
using ShockAuto.Application.Features.ApplicationHandlers.ChangeApplicationStatus;
using ShockAuto.Application.Features.ApplicationHandlers.GetApplicationStatusCounts;
using ShockAuto.Application.Features.ApplicationHandlers.CreateApplication;
using ShockAuto.Application.Features.ApplicationHandlers.GetApplication;
using ShockAuto.Application.Features.ApplicationHandlers.GetApplications;
using ShockAuto.Application.Features.ApplicationHandlers.GetFavouriteApplications;
using ShockAuto.Application.Features.ApplicationHandlers.UpdateApplication;
using ShockAuto.Domain.Enums;

namespace ShockAuto.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ApplicationController : ControllerBase
{
    private const long MaxCreateRequestSize = 75 * 1024 * 1024;

    private readonly ISender _sender;

    public ApplicationController(ISender sender)
    {
        _sender = sender;
    }

    [HttpGet]
    [ProducesResponseType(typeof(GetApplicationsResponse[]), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(string), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetAll([FromQuery] ApplicationStatus status = ApplicationStatus.Active, CancellationToken cancellationToken = default)
    {
        GetApplicationsQuery query = new() { Status = status };
        User.SetClaims(query);

        Result result = await _sender.Send(query, cancellationToken);
        return StatusCode(result.StatusCode, result.Data);
    }

    [HttpGet("{id:guid}")]
    [ProducesResponseType(typeof(GetApplicationResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(string), StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(typeof(string), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Get(Guid id, CancellationToken cancellationToken)
    {
        GetApplicationQuery query = new() { Id = id };
        User.SetClaims(query);

        Result result = await _sender.Send(query, cancellationToken);
        return StatusCode(result.StatusCode, result.Data);
    }

    [HttpGet("GetCounts")]
    [ProducesResponseType(typeof(Dictionary<ApplicationStatus, int>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(string), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetCounts(CancellationToken cancellationToken)
    {
        GetApplicationStatusCountsQuery query = new();
        User.SetClaims(query);

        Result result = await _sender.Send(query, cancellationToken);
        return StatusCode(result.StatusCode, result.Data);
    }

    [HttpGet("GetFavourites")]
    [ProducesResponseType(typeof(GetFavouriteApplicationsResponse[]), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(string), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetFavourites(CancellationToken cancellationToken)
    {
        GetFavouriteApplicationsQuery query = new();
        User.SetClaims(query);

        Result result = await _sender.Send(query, cancellationToken);
        return StatusCode(result.StatusCode, result.Data);
    }

    [HttpPost]
    [RequestSizeLimit(MaxCreateRequestSize)]
    [ProducesResponseType(typeof(CreateApplicationResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(string), StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> Create(CreateApplicationCommand command, CancellationToken cancellationToken)
    {
        User.SetClaims(command);

        Result result = await _sender.Send(command, cancellationToken);
        return StatusCode(result.StatusCode, result.Data);
    }

    [HttpPut]
    [RequestSizeLimit(MaxCreateRequestSize)]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(string), StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(typeof(string), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(UpdateApplicationCommand command, CancellationToken cancellationToken)
    {
        User.SetClaims(command);

        Result result = await _sender.Send(command, cancellationToken);
        return StatusCode(result.StatusCode, result.Data);
    }

    [HttpPut("ChangeStatus")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(string), StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(typeof(string), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> ChangeStatus(ChangeApplicationStatusCommand command, CancellationToken cancellationToken)
    {
        User.SetClaims(command);

        Result result = await _sender.Send(command, cancellationToken);
        return StatusCode(result.StatusCode, result.Data);
    }

    [HttpPut("ChangeFavourite")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(string), StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(typeof(string), StatusCodes.Status404NotFound)]
    public async Task<IActionResult> ChangeFavourite(ChangeApplicationFavouriteCommand command, CancellationToken cancellationToken)
    {
        User.SetClaims(command);

        Result result = await _sender.Send(command, cancellationToken);
        return StatusCode(result.StatusCode, result.Data);
    }
}

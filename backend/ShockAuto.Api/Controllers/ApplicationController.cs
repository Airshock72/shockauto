using Mediator;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ShockAuto.Api.Extensions;
using ShockAuto.Application.Common;
using ShockAuto.Application.Features.ApplicationHandlers.CreateApplication;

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
}

using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ShockAuto.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class AddCustomsTariffs : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "CustomsTariffs",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    ValidFrom = table.Column<DateOnly>(type: "date", nullable: false),
                    ExciseBaseRate = table.Column<decimal>(type: "decimal(18,6)", precision: 18, scale: 6, nullable: false),
                    ExciseAgedRate = table.Column<decimal>(type: "decimal(18,6)", precision: 18, scale: 6, nullable: false),
                    ExciseBaseRateMaxAge = table.Column<int>(type: "int", nullable: false),
                    ExciseClassicMinAge = table.Column<int>(type: "int", nullable: false),
                    ExciseClassicRate = table.Column<decimal>(type: "decimal(18,6)", precision: 18, scale: 6, nullable: false),
                    ExciseHybridRateFactor = table.Column<decimal>(type: "decimal(18,6)", precision: 18, scale: 6, nullable: false),
                    ExciseHybridMaxAge = table.Column<int>(type: "int", nullable: false),
                    ExciseRightHandFactor = table.Column<decimal>(type: "decimal(18,6)", precision: 18, scale: 6, nullable: false),
                    ExciseElectricRightHandAmount = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    ImportDutyBaseRate = table.Column<decimal>(type: "decimal(18,6)", precision: 18, scale: 6, nullable: false),
                    ImportDutyAgeRate = table.Column<decimal>(type: "decimal(18,6)", precision: 18, scale: 6, nullable: false),
                    CustomsServiceFee = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    RegistrationFee = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    ExpertAssessmentFee = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    CustomsDeclarationFee = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    InternalTransitFee = table.Column<decimal>(type: "decimal(18,2)", precision: 18, scale: 2, nullable: false),
                    SingleRegistrationMultiplier = table.Column<decimal>(type: "decimal(18,6)", precision: 18, scale: 6, nullable: false),
                    DoubleRegistrationMultiplier = table.Column<decimal>(type: "decimal(18,6)", precision: 18, scale: 6, nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CustomsTariffs", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "CustomsTariffs",
                columns: new[] { "Id", "CustomsDeclarationFee", "CustomsServiceFee", "DoubleRegistrationMultiplier", "ExciseAgedRate", "ExciseBaseRate", "ExciseBaseRateMaxAge", "ExciseClassicMinAge", "ExciseClassicRate", "ExciseElectricRightHandAmount", "ExciseHybridMaxAge", "ExciseHybridRateFactor", "ExciseRightHandFactor", "ExpertAssessmentFee", "ImportDutyAgeRate", "ImportDutyBaseRate", "InternalTransitFee", "RegistrationFee", "SingleRegistrationMultiplier", "ValidFrom" },
                values: new object[] { 1, 50m, 150m, 2m, 4.5m, 1.5m, 6, 31, 1m, 3000m, 6, 0.4m, 3m, 30m, 0.0025m, 0.05m, 50m, 200m, 1m, new DateOnly(2026, 1, 1) });

            migrationBuilder.CreateIndex(
                name: "IX_CustomsTariffs_ValidFrom",
                table: "CustomsTariffs",
                column: "ValidFrom",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "CustomsTariffs");
        }
    }
}

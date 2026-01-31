using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GadgetHub.Migrations
{
    /// <inheritdoc />
    public partial class AddEstimatedDeliveryDate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "EstimatedDeliveryDate",
                table: "Orders",
                type: "datetime2",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_OrderItems_SelectedDistributorId",
                table: "OrderItems",
                column: "SelectedDistributorId");

            migrationBuilder.AddForeignKey(
                name: "FK_OrderItems_Distributors_SelectedDistributorId",
                table: "OrderItems",
                column: "SelectedDistributorId",
                principalTable: "Distributors",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_OrderItems_Distributors_SelectedDistributorId",
                table: "OrderItems");

            migrationBuilder.DropIndex(
                name: "IX_OrderItems_SelectedDistributorId",
                table: "OrderItems");

            migrationBuilder.DropColumn(
                name: "EstimatedDeliveryDate",
                table: "Orders");
        }
    }
}

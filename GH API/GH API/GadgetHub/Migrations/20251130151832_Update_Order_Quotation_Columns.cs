using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GadgetHub.Migrations
{
    /// <inheritdoc />
    public partial class Update_Order_Quotation_Columns : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Quantity",
                table: "QuotationItems",
                newName: "QuantityAvailable");

            migrationBuilder.RenameColumn(
                name: "Available",
                table: "QuotationItems",
                newName: "IsAvailable");

            migrationBuilder.AddColumn<DateTime>(
                name: "EstimatedDelivery",
                table: "Quotations",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<DateTime>(
                name: "ReceivedAt",
                table: "Quotations",
                type: "datetime2",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.AlterColumn<string>(
                name: "Status",
                table: "Orders",
                type: "nvarchar(max)",
                nullable: true,
                defaultValue: "PendingQuotations",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldDefaultValue: "PendingQuotations");

            migrationBuilder.AlterColumn<string>(
                name: "CustomerName",
                table: "Orders",
                type: "nvarchar(max)",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AlterColumn<string>(
                name: "CustomerEmail",
                table: "Orders",
                type: "nvarchar(max)",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.AddColumn<string>(
                name: "ApprovalNote",
                table: "Orders",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "DistributorOrderId",
                table: "Orders",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<DateTime>(
                name: "EstimatedDelivery",
                table: "Orders",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "SelectedDistributorId",
                table: "Orders",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ApiUrl",
                table: "Distributors",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.UpdateData(
                table: "Distributors",
                keyColumn: "Id",
                keyValue: 1,
                column: "ApiUrl",
                value: null);

            migrationBuilder.UpdateData(
                table: "Distributors",
                keyColumn: "Id",
                keyValue: 2,
                column: "ApiUrl",
                value: null);

            migrationBuilder.UpdateData(
                table: "Distributors",
                keyColumn: "Id",
                keyValue: 3,
                column: "ApiUrl",
                value: null);

            migrationBuilder.CreateIndex(
                name: "IX_Quotations_DistributorId",
                table: "Quotations",
                column: "DistributorId");

            migrationBuilder.CreateIndex(
                name: "IX_Quotations_OrderId",
                table: "Quotations",
                column: "OrderId");

            migrationBuilder.CreateIndex(
                name: "IX_QuotationItems_ProductId",
                table: "QuotationItems",
                column: "ProductId");

            migrationBuilder.CreateIndex(
                name: "IX_Orders_SelectedDistributorId",
                table: "Orders",
                column: "SelectedDistributorId");

            migrationBuilder.AddForeignKey(
                name: "FK_Orders_Distributors_SelectedDistributorId",
                table: "Orders",
                column: "SelectedDistributorId",
                principalTable: "Distributors",
                principalColumn: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_QuotationItems_Products_ProductId",
                table: "QuotationItems",
                column: "ProductId",
                principalTable: "Products",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Quotations_Distributors_DistributorId",
                table: "Quotations",
                column: "DistributorId",
                principalTable: "Distributors",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_Quotations_Orders_OrderId",
                table: "Quotations",
                column: "OrderId",
                principalTable: "Orders",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Orders_Distributors_SelectedDistributorId",
                table: "Orders");

            migrationBuilder.DropForeignKey(
                name: "FK_QuotationItems_Products_ProductId",
                table: "QuotationItems");

            migrationBuilder.DropForeignKey(
                name: "FK_Quotations_Distributors_DistributorId",
                table: "Quotations");

            migrationBuilder.DropForeignKey(
                name: "FK_Quotations_Orders_OrderId",
                table: "Quotations");

            migrationBuilder.DropIndex(
                name: "IX_Quotations_DistributorId",
                table: "Quotations");

            migrationBuilder.DropIndex(
                name: "IX_Quotations_OrderId",
                table: "Quotations");

            migrationBuilder.DropIndex(
                name: "IX_QuotationItems_ProductId",
                table: "QuotationItems");

            migrationBuilder.DropIndex(
                name: "IX_Orders_SelectedDistributorId",
                table: "Orders");

            migrationBuilder.DropColumn(
                name: "EstimatedDelivery",
                table: "Quotations");

            migrationBuilder.DropColumn(
                name: "ReceivedAt",
                table: "Quotations");

            migrationBuilder.DropColumn(
                name: "ApprovalNote",
                table: "Orders");

            migrationBuilder.DropColumn(
                name: "DistributorOrderId",
                table: "Orders");

            migrationBuilder.DropColumn(
                name: "EstimatedDelivery",
                table: "Orders");

            migrationBuilder.DropColumn(
                name: "SelectedDistributorId",
                table: "Orders");

            migrationBuilder.DropColumn(
                name: "ApiUrl",
                table: "Distributors");

            migrationBuilder.RenameColumn(
                name: "QuantityAvailable",
                table: "QuotationItems",
                newName: "Quantity");

            migrationBuilder.RenameColumn(
                name: "IsAvailable",
                table: "QuotationItems",
                newName: "Available");

            migrationBuilder.AlterColumn<string>(
                name: "Status",
                table: "Orders",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "PendingQuotations",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldNullable: true,
                oldDefaultValue: "PendingQuotations");

            migrationBuilder.AlterColumn<string>(
                name: "CustomerName",
                table: "Orders",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldNullable: true);

            migrationBuilder.AlterColumn<string>(
                name: "CustomerEmail",
                table: "Orders",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldNullable: true);
        }
    }
}

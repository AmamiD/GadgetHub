using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace GadgetHub.Migrations
{
    /// <inheritdoc />
    public partial class UpdateProductModel : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_OrderItems_Distributors_SelectedDistributorId",
                table: "OrderItems");

            migrationBuilder.DropColumn(
                name: "Price",
                table: "Products");

            migrationBuilder.AddColumn<string>(
                name: "Description",
                table: "Products",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 1,
                column: "Description",
                value: "High-quality wireless earbuds with noise cancellation.");

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 2,
                column: "Description",
                value: "Feature-rich smartwatch with fitness tracking and notifications.");

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 3,
                column: "Description",
                value: "Fast-charging power bank with dual USB outputs.");

            migrationBuilder.InsertData(
                table: "Products",
                columns: new[] { "Id", "Description", "Name", "SKU" },
                values: new object[,]
                {
                    { 4, "Compact speaker with deep bass and 12-hour playtime.", "Bluetooth Speaker Mini", "GW-004" },
                    { 5, "High precision gaming mouse with RGB lighting.", "Gaming Mouse Pro", "GW-005" },
                    { 6, "Backlit mechanical keyboard with blue switches.", "Mechanical Keyboard RGB", "GW-006" },
                    { 7, "Over-ear headphones with active noise cancellation.", "Noise Cancelling Headphones", "GW-007" },
                    { 8, "Compact wall charger with fast charging support.", "USB-C Fast Charger 30W", "GW-008" },
                    { 9, "Adjustable and strong grip car mount for smartphones.", "Car Phone Holder", "GW-009" },
                    { 10, "Color-changing LED strip with remote and app control.", "Smart LED Strip Light", "GW-010" },
                    { 11, "Cooling pad with dual fans for laptop heat management.", "Laptop Cooling Pad", "GW-011" },
                    { 12, "Slim wireless combo with long battery life.", "Wireless Keyboard & Mouse Combo", "GW-012" },
                    { 13, "WiFi smart plug with app and voice assistant support.", "Smart Home Plug", "GW-013" },
                    { 14, "Waterproof action camera with 4K recording.", "Action Camera 4K", "GW-014" },
                    { 15, "Fitness band with heart rate and sleep tracking.", "Fitness Tracker Band", "GW-015" },
                    { 16, "High-definition webcam with built-in microphone.", "HD Webcam 1080p", "GW-016" },
                    { 17, "High-speed USB 3.0 flash drive 64GB.", "USB 64GB Flash Drive", "GW-017" },
                    { 18, "Ergonomic adjustable stand for laptops.", "Laptop Stand Adjustable", "GW-018" },
                    { 19, "Virtual reality headset compatible with smartphones.", "VR Headset Basic", "GW-019" },
                    { 20, "Qi wireless charger pad for smartphones and earbuds.", "Wireless Charging Pad", "GW-020" }
                });

            migrationBuilder.AddForeignKey(
                name: "FK_OrderItems_Distributors_SelectedDistributorId",
                table: "OrderItems",
                column: "SelectedDistributorId",
                principalTable: "Distributors",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_OrderItems_Distributors_SelectedDistributorId",
                table: "OrderItems");

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 4);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 5);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 11);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 12);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 13);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 14);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 15);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 16);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 17);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 18);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 19);

            migrationBuilder.DeleteData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 20);

            migrationBuilder.DropColumn(
                name: "Description",
                table: "Products");

            migrationBuilder.AddColumn<decimal>(
                name: "Price",
                table: "Products",
                type: "decimal(18,2)",
                precision: 18,
                scale: 2,
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 1,
                column: "Price",
                value: 49.99m);

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 2,
                column: "Price",
                value: 129.99m);

            migrationBuilder.UpdateData(
                table: "Products",
                keyColumn: "Id",
                keyValue: 3,
                column: "Price",
                value: 25.00m);

            migrationBuilder.AddForeignKey(
                name: "FK_OrderItems_Distributors_SelectedDistributorId",
                table: "OrderItems",
                column: "SelectedDistributorId",
                principalTable: "Distributors",
                principalColumn: "Id");
        }
    }
}

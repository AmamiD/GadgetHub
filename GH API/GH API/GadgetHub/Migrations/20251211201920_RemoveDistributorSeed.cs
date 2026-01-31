using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace GadgetHub.Migrations
{
    /// <inheritdoc />
    public partial class RemoveDistributorSeed : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Distributors",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Distributors",
                keyColumn: "Id",
                keyValue: 2);

            migrationBuilder.DeleteData(
                table: "Distributors",
                keyColumn: "Id",
                keyValue: 3);

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Distributors",
                columns: new[] { "Id", "ApiUrl", "BaseUrl", "Email", "Name", "PasswordHash" },
                values: new object[,]
                {
                    { 1, null, "https://mock/techworld", "techworld@distributor.com", "TechWorld", "$2a$11$vFv9EbVjHaK1ZBGKeFFCeOQe6990x4Ls3q6rWxM/9vZe1QbMi5X32" },
                    { 2, null, "https://mock/electrocom", "electrocom@distributor.com", "ElectroCom", "$2a$11$vFv9EbVjHaK1ZBGKeFFCeOQe6990x4Ls3q6rWxM/9vZe1QbMi5X32" },
                    { 3, null, "https://mock/gadgetcentral", "gadgetcentral@distributor.com", "GadgetCentral", "$2a$11$vFv9EbVjHaK1ZBGKeFFCeOQe6990x4Ls3q6rWxM/9vZe1QbMi5X32" }
                });

            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "Email", "Name", "PasswordHash", "Role" },
                values: new object[] { 1, "admin@gadgethub.com", "Admin", "$2a$11$KxuFfYd9ZFD9vdYwEUItIu8Q8rTelUHFMhVbaPQtCbEwFS3xsuD7K", "Admin" });
        }
    }
}

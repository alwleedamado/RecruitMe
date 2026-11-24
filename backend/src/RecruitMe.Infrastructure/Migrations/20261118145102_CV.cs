using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace RecruitMe.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class CV : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_WorkExperience_Applicants_ApplicaId",
                table: "WorkExperience");

            migrationBuilder.DropIndex(
                name: "IX_Applications_ApplicantId_JobId",
                table: "Applications");

            migrationBuilder.DropPrimaryKey(
                name: "PK_WorkExperience",
                table: "WorkExperience");

            migrationBuilder.RenameTable(
                name: "WorkExperience",
                newName: "WorkExperiences");

            migrationBuilder.RenameIndex(
                name: "IX_WorkExperience_Id_ApplicaId",
                table: "WorkExperiences",
                newName: "IX_WorkExperiences_Id_ApplicaId");

            migrationBuilder.RenameIndex(
                name: "IX_WorkExperience_ApplicaId",
                table: "WorkExperiences",
                newName: "IX_WorkExperiences_ApplicaId");

            migrationBuilder.AddColumn<string>(
                name: "CvUrl",
                table: "Applications",
                type: "nvarchar(450)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddPrimaryKey(
                name: "PK_WorkExperiences",
                table: "WorkExperiences",
                column: "Id");

            migrationBuilder.CreateIndex(
                name: "IX_Applications_ApplicantId",
                table: "Applications",
                column: "ApplicantId");

            migrationBuilder.CreateIndex(
                name: "IX_Applications_CvUrl",
                table: "Applications",
                column: "CvUrl");

            migrationBuilder.CreateIndex(
                name: "IX_Applications_Id_JobId",
                table: "Applications",
                columns: new[] { "Id", "JobId" },
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Applications_Applicants_ApplicantId",
                table: "Applications",
                column: "ApplicantId",
                principalTable: "Applicants",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_WorkExperiences_Applicants_ApplicaId",
                table: "WorkExperiences",
                column: "ApplicaId",
                principalTable: "Applicants",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Applications_Applicants_ApplicantId",
                table: "Applications");

            migrationBuilder.DropForeignKey(
                name: "FK_WorkExperiences_Applicants_ApplicaId",
                table: "WorkExperiences");

            migrationBuilder.DropIndex(
                name: "IX_Applications_ApplicantId",
                table: "Applications");

            migrationBuilder.DropIndex(
                name: "IX_Applications_CvUrl",
                table: "Applications");

            migrationBuilder.DropIndex(
                name: "IX_Applications_Id_JobId",
                table: "Applications");

            migrationBuilder.DropPrimaryKey(
                name: "PK_WorkExperiences",
                table: "WorkExperiences");

            migrationBuilder.DropColumn(
                name: "CvUrl",
                table: "Applications");

            migrationBuilder.RenameTable(
                name: "WorkExperiences",
                newName: "WorkExperience");

            migrationBuilder.RenameIndex(
                name: "IX_WorkExperiences_Id_ApplicaId",
                table: "WorkExperience",
                newName: "IX_WorkExperience_Id_ApplicaId");

            migrationBuilder.RenameIndex(
                name: "IX_WorkExperiences_ApplicaId",
                table: "WorkExperience",
                newName: "IX_WorkExperience_ApplicaId");

            migrationBuilder.AddPrimaryKey(
                name: "PK_WorkExperience",
                table: "WorkExperience",
                column: "Id");

            migrationBuilder.CreateIndex(
                name: "IX_Applications_ApplicantId_JobId",
                table: "Applications",
                columns: new[] { "ApplicantId", "JobId" },
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_WorkExperience_Applicants_ApplicaId",
                table: "WorkExperience",
                column: "ApplicaId",
                principalTable: "Applicants",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}

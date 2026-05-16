const {
    SlashCommandBuilder,
    PermissionFlagsBits
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("timeout")
        .setDescription("Timeout a member")
        .addUserOption(option =>
            option
                .setName("user")
                .setDescription("User")
                .setRequired(true)
        )
        .addIntegerOption(option =>
            option
                .setName("minutes")
                .setDescription("Minutes")
                .setRequired(true)
        )
        .setDefaultMemberPermissions(
            PermissionFlagsBits.ModerateMembers
        ),

    async execute(interaction) {

        const user =
            interaction.options.getUser("user");

        const minutes =
            interaction.options.getInteger("minutes");

        const member =
            interaction.guild.members.cache.get(user.id);

        if (!member) {
            return interaction.reply({
                content: "User not found.",
                ephemeral: true
            });
        }

        await member.timeout(
            minutes * 60 * 1000
        );

        interaction.reply(
            `${user.tag} timed out for ${minutes} minutes.`
        );
    }
};
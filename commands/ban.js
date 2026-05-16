const {
    SlashCommandBuilder,
    PermissionFlagsBits
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("ban")
        .setDescription("Ban a member")
        .addUserOption(option =>
            option
                .setName("user")
                .setDescription("User to ban")
                .setRequired(true)
        )
        .addStringOption(option =>
            option
                .setName("reason")
                .setDescription("Reason")
        )
        .setDefaultMemberPermissions(
            PermissionFlagsBits.BanMembers
        ),

    async execute(interaction) {

        const user = interaction.options.getUser("user");
        const reason =
            interaction.options.getString("reason")
            || "No reason provided";

        const member =
            interaction.guild.members.cache.get(user.id);

        if (!member) {
            return interaction.reply({
                content: "User not found.",
                ephemeral: true
            });
        }

        await member.ban({ reason });

        interaction.reply(
            `${user.tag} has been banned.\nReason: ${reason}`
        );
    }
};
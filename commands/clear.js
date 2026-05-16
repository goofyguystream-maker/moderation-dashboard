const {
    SlashCommandBuilder,
    PermissionFlagsBits
} = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("clear")
        .setDescription("Delete messages")
        .addIntegerOption(option =>
            option
                .setName("amount")
                .setDescription("Amount")
                .setRequired(true)
        )
        .setDefaultMemberPermissions(
            PermissionFlagsBits.ManageMessages
        ),

    async execute(interaction) {

        const amount =
            interaction.options.getInteger("amount");

        if (amount > 100) {
            return interaction.reply({
                content: "Maximum is 100 messages.",
                ephemeral: true
            });
        }

        await interaction.channel.bulkDelete(amount);

        interaction.reply({
            content: `Deleted ${amount} messages.`,
            ephemeral: true
        });
    }
};
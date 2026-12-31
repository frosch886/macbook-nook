rex.action{
  name = "apply_look",
  title = "Apply My Look",
  run = function(ctx, args)
    rex.client.queue("client.theme.import", {
      path = os.getenv("HOME") .. "/Developer/macbook-nook/rex/themes/Ubuntu-ColorScheme",
    })
    rex.client.queue("client.setting.interface.appearance.scheme", { value = "dark" })
    rex.client.queue("client.setting.terminal.typography.size", { value = 17 })
  end,
}

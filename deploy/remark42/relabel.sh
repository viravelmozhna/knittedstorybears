#!/bin/sh
# Rewords the widget's English text: readers only ever give a name (there is
# no account or login provider), so "Sign in" was misleading.
# Run at image build time; fails the build if an upstream update changed a
# string, so a version bump can't silently bring the old wording back.
set -eu
f=/srv/web/remark.mjs

swap() {
	grep -qF "$1" "$f" || { echo "relabel: not found in $f: $1" >&2; exit 1; }
	# Escape for sed: the strings contain no "|" or newlines.
	from=$(printf '%s' "$1" | sed 's/[][\.*^$/]/\\&/g')
	to=$(printf '%s' "$2" | sed 's/[\&/]/\\&/g')
	sed -i "s|$from|$to|g" "$f"
}

swap 'id:"auth.signin",defaultMessage:"Sign in"' 'id:"auth.signin",defaultMessage:"Add your name"'
swap 'id:"auth.username",defaultMessage:"Name"' 'id:"auth.username",defaultMessage:"Your name"'
swap 'id:"auth.submit",defaultMessage:"Confirm"' 'id:"auth.submit",defaultMessage:"Continue"'
swap 'id:"auth.signout",defaultMessage:"Sign out"' 'id:"auth.signout",defaultMessage:"Change name"'
swap 'defaultMessage:"Anonymous users cannot upload images. Sign in with an account to attach images."' 'defaultMessage:"Pictures can'"'"'t be added to comments."'
swap 'defaultMessage:"Sign in to upload images."' 'defaultMessage:"Pictures can'"'"'t be added to comments."'
swap 'defaultMessage:"Allow cookies to log in and comment"' 'defaultMessage:"Allow cookies to comment"'
# The name form's heading prints the raw provider id ("anonymous").
swap '{class:"auth-form-title"},[n[0]??""]' '{class:"auth-form-title"},["No account needed"]'
echo "relabel: done"
